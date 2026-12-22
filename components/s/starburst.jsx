import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s_ty5t6xu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="s_ty5t6xu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:starburst"} {...others} />);
}

export default Component;
