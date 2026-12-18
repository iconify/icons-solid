import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z6soqjb4o.css';
import '../../css/h/hrwqdnb5i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="z6soqjb4o"/><path class="hrwqdnb5i"/><line x1="3" x2="21" y1="12.5" y2="12.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:briefcase"} {...others} />);
}

export default Component;
