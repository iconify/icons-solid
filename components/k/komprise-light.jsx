import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wc6xrhh7d.css';
import '../../css/b/bvuicll2u.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="wc6xrhh7d"/><path class="bvuicll2u"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:komprise-light"} {...others} />);
}

export default Component;
