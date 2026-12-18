import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t3cgc3piv.css';
import '../../css/y/yareoqbos.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="t3cgc3piv"/><path class="yareoqbos"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:sidebar-menu-contrast"} {...others} />);
}

export default Component;
