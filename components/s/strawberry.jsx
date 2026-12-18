import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/anang-4xt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="anang-4xt"/><line x1="12" x2="12" y1="5.25" y2="2.75"/><line x1="9" x2="9" y1="11.25" y2="11.75"/><line x1="15" x2="15" y1="11.25" y2="11.75"/><line x1="12" x2="12" y1="13.5" y2="14"/><line x1="9.75" x2="9.75" y1="15.75" y2="16.25"/><line x1="14.25" x2="14.25" y1="15.75" y2="16.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:strawberry"} {...others} />);
}

export default Component;
