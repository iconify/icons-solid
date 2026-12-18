import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/iheb-ybeb.css';
import '../../css/s/sii53yb0v.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="iheb-ybeb"/><path class="sii53yb0v"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:mic-on-duo-solid"} {...others} />);
}

export default Component;
