import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tnl2s2cnr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="tnl2s2cnr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"esoteric:angle-descendant"} {...others} />);
}

export default Component;
