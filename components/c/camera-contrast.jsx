import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xcc4fpbpw.css';
import '../../css/u/uzjskcbad.css';
import '../../css/d/didmv4rqr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xcc4fpbpw"/><path class="uzjskcbad"/><path class="didmv4rqr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:camera-contrast"} {...others} />);
}

export default Component;
