import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/aothddr2q.css';
import '../../css/i/ioh0ijvng.css';
import '../../css/h/hj-ppubbn.css';
import '../../css/m/m5tu6e7vq.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="aothddr2q"/><path class="ioh0ijvng"/><path class="hj-ppubbn"/><path class="m5tu6e7vq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:sn-1x1"} {...others} />);
}

export default Component;
