import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y7qjbn1qp.css';
import '../../css/h/hupbnkb5t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y7qjbn1qp"/><path class="hupbnkb5t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:user-id"} {...others} />);
}

export default Component;
