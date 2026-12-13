import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/v7s5g7jpp.css';
import '../../css/d/drjoy9w4o.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary v7s5g7jpp"/><path class="drjoy9w4o primary"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:supabase-duo"} {...others} />);
}

export default Component;
