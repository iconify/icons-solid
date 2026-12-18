import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/szxihzbaa.css';
import '../../css/e/edecxfb1b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="szxihzbaa"/><path class="edecxfb1b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:cloud-contrast"} {...others} />);
}

export default Component;
