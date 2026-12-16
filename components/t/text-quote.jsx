import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y_9su_a4w.css';
import '../../css/c/cp75sqb6p.css';
import '../../css/j/jd70-wbzh.css';
import '../../css/t/tylv9rptk.css';
import '../../css/s/slm-2rs1e.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wm-shadow y_9su_a4w"/><path class="cp75sqb6p wm-k"/><path class="jd70-wbzh wm-k"/><path class="tylv9rptk wm-a"/><path class="slm-2rs1e wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:text-quote"} {...others} />);
}

export default Component;
