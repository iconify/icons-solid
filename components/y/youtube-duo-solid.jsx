import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vaub4ub1l.css';
import '../../css/z/z3bsme1rr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vaub4ub1l"/><path class="z3bsme1rr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:youtube-duo-solid"} {...others} />);
}

export default Component;
