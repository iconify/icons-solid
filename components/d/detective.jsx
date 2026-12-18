import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/ckxxrwk9b.css';
import '../../css/h/htup0e7jo.css';
import '../../css/z/zao1zbc6z.css';
import '../../css/f/faxm2pgww.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ckxxrwk9b"/><path class="htup0e7jo"/><path class="zao1zbc6z"/><path class="faxm2pgww"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:detective"} {...others} />);
}

export default Component;
