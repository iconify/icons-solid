import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/m0uyvgb5m.css';
import '../../css/y/y4cbqnbbv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="m0uyvgb5m"/><path class="y4cbqnbbv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:pin-duo-stroke"} {...others} />);
}

export default Component;
