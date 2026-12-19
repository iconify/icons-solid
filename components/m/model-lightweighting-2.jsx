import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qwm28icot.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qwm28icot"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:model-lightweighting-2"} {...others} />);
}

export default Component;
