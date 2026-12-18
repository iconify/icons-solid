import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vuym1hbct.css';
import '../../css/v/vsjxmd40z.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vuym1hbct"/><path class="vsjxmd40z"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:lightning-thunder-electric-on-duo-stroke"} {...others} />);
}

export default Component;
