import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jfy1jhafc.css';
import '../../css/l/lcgbj077i.css';
import '../../css/v/vnfzy8bzr.css';
import '../../css/e/e46gz7bst.css';
import '../../css/s/sj_jcqt7y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jfy1jhafc"/><path class="lcgbj077i"/><line x1="8" x2="11.5" y1="11.5" y2="11.5"/><rect class="vnfzy8bzr"/><path class="e46gz7bst"/><rect class="sj_jcqt7y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:file-stamp"} {...others} />);
}

export default Component;
