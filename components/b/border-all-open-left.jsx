import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s3b_v9ajr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="s3b_v9ajr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:border-all-open-left"} {...others} />);
}

export default Component;
