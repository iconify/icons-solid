import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l3t4jyb5i.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="l3t4jyb5i"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:circle-vert-striped-curve-simple"} {...others} />);
}

export default Component;
