import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/eweh39daf.css';
import '../../css/p/p1ftbsk9y.css';
import '../../css/b/bgxh6hbbv.css';
import '../../css/b/bijrxq2no.css';
import '../../css/y/yqm8t-b-r.css';
import '../../css/d/dzg4kgbxk.css';
import '../../css/y/y8h58_gan.css';
import '../../css/l/lmps3hbur.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="eweh39daf wm-shadow"/><path class="p1ftbsk9y wm-k"/><path class="bgxh6hbbv wm-k"/><path class="bijrxq2no wm-k"/><path class="wm-k yqm8t-b-r"/><path class="dzg4kgbxk wm-shine"/><path class="wm-k y8h58_gan"/><path class="lmps3hbur wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-plush:leafy-green"} {...others} />);
}

export default Component;
