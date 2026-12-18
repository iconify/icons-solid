import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/oe8acyvli.css';
import '../../css/j/jwsq_7b9l.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="oe8acyvli"/><path class="jwsq_7b9l"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:ball-football-duo-solid"} {...others} />);
}

export default Component;
