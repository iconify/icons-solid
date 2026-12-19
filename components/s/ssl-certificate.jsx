import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hi9m0bbce.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hi9m0bbce"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:ssl-certificate"} {...others} />);
}

export default Component;
