import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/alzbrsa8t.css';
import '../../css/i/iw-h9ix6j.css';
import '../../css/g/gck22xi3r.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="alzbrsa8t"/><path class="iw-h9ix6j"/><path class="gck22xi3r"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:three-dots-menu-vertical"} {...others} />);
}

export default Component;
