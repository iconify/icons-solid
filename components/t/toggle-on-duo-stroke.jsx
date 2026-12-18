import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/k-z_oe9ml.css';
import '../../css/z/z_6rxid7c.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="k-z_oe9ml"/><path class="z_6rxid7c"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:toggle-on-duo-stroke"} {...others} />);
}

export default Component;
