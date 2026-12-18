import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z3i3ylwyt.css';
import '../../css/o/ogt4isoby.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="z3i3ylwyt"/><path class="ogt4isoby"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:battery-three-cell-duo-solid"} {...others} />);
}

export default Component;
