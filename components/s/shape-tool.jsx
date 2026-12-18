import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/ssg8ofbfu.css';
import '../../css/r/rgd0vei8e.css';
import '../../css/l/ldn04ybda.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="ssg8ofbfu"/><rect class="rgd0vei8e"/><path class="ldn04ybda"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:shape-tool"} {...others} />);
}

export default Component;
