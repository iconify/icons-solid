import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rj106cbwy.css';
import '../../css/a/a-itx2g8j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="rj106cbwy"/><path class="a-itx2g8j"/><line x1="12" x2="12" y1="13.75" y2="20.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:person-reading"} {...others} />);
}

export default Component;
