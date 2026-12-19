import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dbt-bl3yq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="dbt-bl3yq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:lock-dots"} {...others} />);
}

export default Component;
