import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rkx1zc34w.css';
import '../../css/z/z68bwob_v.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rkx1zc34w"/><path class="z68bwob_v"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:rocket-ship-contrast"} {...others} />);
}

export default Component;
