import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rjprc2bzd.css';
import '../../css/k/k10oudb4u.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="rjprc2bzd"/><path class="k10oudb4u"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:safebucket-light"} {...others} />);
}

export default Component;
