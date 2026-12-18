import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y_6arjb1f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y_6arjb1f"/><line x1="5.5" x2="18.5" y1="17" y2="17"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:anvil"} {...others} />);
}

export default Component;
