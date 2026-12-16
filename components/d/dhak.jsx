import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cs8_o4jlt.css';
import '../../css/z/zfsa18tkk.css';
import '../../css/z/zzn09-b2c.css';
import '../../css/e/ex-szfm7q.css';
import '../../css/x/x7b9rrbez.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="cs8_o4jlt wm-k"/><path class="wm-k zfsa18tkk"/><path class="wm-k zzn09-b2c"/><path class="ex-szfm7q wm-a"/><path class="wm-k x7b9rrbez"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:dhak"} {...others} />);
}

export default Component;
