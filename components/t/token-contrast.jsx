import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y7x6i3bbq.css';
import '../../css/c/cygnk2yir.css';
import '../../css/i/iubxm5btv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="y7x6i3bbq"/><path class="cygnk2yir"/><path class="iubxm5btv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:token-contrast"} {...others} />);
}

export default Component;
