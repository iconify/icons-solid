import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gq4hdwb6b.css';
import '../../css/m/m0ypgzbmq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gq4hdwb6b"/><path class="m0ypgzbmq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:trophy-contrast"} {...others} />);
}

export default Component;
