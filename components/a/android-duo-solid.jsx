import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lxu_jd-zq.css';
import '../../css/t/t-hipq4rl.css';
import '../../css/r/rb2szbcsq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lxu_jd-zq"/><path class="t-hipq4rl"/><path class="rb2szbcsq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:android-duo-solid"} {...others} />);
}

export default Component;
