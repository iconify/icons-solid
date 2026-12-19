import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gjju7srqc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gjju7srqc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:apps-circle-arrow-up-left"} {...others} />);
}

export default Component;
