import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xqrzvrb5m.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xqrzvrb5m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:calendar-check-corner"} {...others} />);
}

export default Component;
