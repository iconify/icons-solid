import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qi4iqdggy.css';
import '../../css/q/qyknklbbj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qi4iqdggy"/><path class="qyknklbbj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:battery-three-cell-duo-stroke"} {...others} />);
}

export default Component;
