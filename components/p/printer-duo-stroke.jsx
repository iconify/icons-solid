import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/m1hqibbil.css';
import '../../css/u/ucxbq73sg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="m1hqibbil"/><path class="ucxbq73sg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:printer-duo-stroke"} {...others} />);
}

export default Component;
