import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/uk5_ccxbb.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="uk5_ccxbb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:volume-up"} {...others} />);
}

export default Component;
