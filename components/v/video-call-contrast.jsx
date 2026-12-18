import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/g_-_5ubnk.css';
import '../../css/g/gqu9f-bjl.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="g_-_5ubnk"/><path class="gqu9f-bjl"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:video-call-contrast"} {...others} />);
}

export default Component;
