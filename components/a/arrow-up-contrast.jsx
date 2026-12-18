import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/obk7f947d.css';
import '../../css/l/lkgy5jbrd.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="obk7f947d"/><path class="lkgy5jbrd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:arrow-up-contrast"} {...others} />);
}

export default Component;
