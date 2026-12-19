import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/u2o7_maof.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="u2o7_maof"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:circle-corner-chevron-up-down"} {...others} />);
}

export default Component;
