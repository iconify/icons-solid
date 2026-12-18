import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xh-1wdoen.css';
import '../../css/c/cqqurwxaa.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xh-1wdoen"/><path class="cqqurwxaa"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:external-link-square-duo-stroke"} {...others} />);
}

export default Component;
