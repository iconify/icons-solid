import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rdbu4vbbq.css';
import '../../css/g/ge-2pc_zv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rdbu4vbbq"/><path class="ge-2pc_zv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:gift-duo-stroke"} {...others} />);
}

export default Component;
