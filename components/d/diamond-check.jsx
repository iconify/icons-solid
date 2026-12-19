import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qdm-t9qog.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qdm-t9qog"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:diamond-check"} {...others} />);
}

export default Component;
