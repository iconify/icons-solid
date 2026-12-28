import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hivyiobii.css';
import '../../css/b/bk0ffll6i.css';
import '../../css/k/k1el0dv6q.css';
import '../../css/t/tlcwxh30o.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="hivyiobii"/><path class="bk0ffll6i"/><path class="k1el0dv6q"/><path class="tlcwxh30o"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:bs-4x3"} {...others} />);
}

export default Component;
