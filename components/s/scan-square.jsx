import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/stsqfp4nz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="stsqfp4nz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:scan-square"} {...others} />);
}

export default Component;
