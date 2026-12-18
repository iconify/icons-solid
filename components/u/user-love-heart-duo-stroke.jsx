import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/om1zzchev.css';
import '../../css/s/s9rpxkbeo.css';
import '../../css/x/xmk6d0tfd.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="om1zzchev"/><path class="s9rpxkbeo"/><path class="xmk6d0tfd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:user-love-heart-duo-stroke"} {...others} />);
}

export default Component;
