import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wmwca98_w.css';
import '../../css/c/ckqe_zahf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wmwca98_w"/><circle class="ckqe_zahf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:kangaroo"} {...others} />);
}

export default Component;
