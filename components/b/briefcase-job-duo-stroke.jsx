import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/o6prybxow.css';
import '../../css/v/v9ild9b6h.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="o6prybxow"/><path class="v9ild9b6h"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:briefcase-job-duo-stroke"} {...others} />);
}

export default Component;
