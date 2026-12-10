import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kl-0tdb1u.css';
import '../../css/u/udun7ibuq.css';
import '../../css/y/y05ll51-x.css';
import '../../css/g/gt8h2xczi.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="kl-0tdb1u"/><path class="udun7ibuq"/><path class="y05ll51-x"/><path class="gt8h2xczi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:pt-30-4x3"} {...others} />);
}

export default Component;
