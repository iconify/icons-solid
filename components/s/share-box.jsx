import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tyt_8rbjn.css';
import '../../css/b/b_kgmabli.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tyt_8rbjn"/><line x1="12" x2="12" y1="3.5" y2="14.5"/><path class="b_kgmabli"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:share-box"} {...others} />);
}

export default Component;
