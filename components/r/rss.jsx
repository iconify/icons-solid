import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h1bzvdbmx.css';
import '../../css/t/tq6-2rbvd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="h1bzvdbmx"/><path class="tq6-2rbvd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:rss"} {...others} />);
}

export default Component;
