import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/shvec_xgt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="shvec_xgt"/><line x1="17.5" x2="6.5" y1="3.75" y2="20.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:empty-set"} {...others} />);
}

export default Component;
