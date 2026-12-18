import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ek7gzfbkj.css';
import '../../css/o/o2s5kob4z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ek7gzfbkj"/><path class="o2s5kob4z"/><line x1="10" x2="14" y1="12.5" y2="12.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:archive"} {...others} />);
}

export default Component;
