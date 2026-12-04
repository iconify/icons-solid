import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/uz_weo_mi.css';
import '../../css/g/g77kxxbbp.css';
import '../../css/x/xwe2ldb4p.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="uz_weo_mi"/><path class="g77kxxbbp"/><path class="xwe2ldb4p"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:devin"} {...others} />);
}

export default Component;
