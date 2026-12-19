import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tdadc_p3m.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="tdadc_p3m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:2-ellipses-3"} {...others} />);
}

export default Component;
