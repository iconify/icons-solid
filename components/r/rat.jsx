import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xvzyl5o3u.css';
import '../../css/e/e-t59ccsx.css';
import '../../css/i/i0iprfmzi.css';
import '../../css/e/eisy0ac5p.css';
import '../../css/v/vop5smb2o.css';
import '../../css/i/i_48qeb7k.css';
import '../../css/h/hft3sp90e.css';
import '../../css/i/i6zpzmbbs.css';
import '../../css/j/jokw6bc7e.css';
import '../../css/b/bmojt7b5r.css';
import '../../css/j/j-3kczbyw.css';
import '../../css/y/yn5c8zjet.css';
import '../../css/j/jczb7ciuz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wm-shadow xvzyl5o3u"/><path class="e-t59ccsx wm-k"/><path class="i0iprfmzi wm-k"/><path class="eisy0ac5p wm-k"/><path class="vop5smb2o wm-k"/><path class="i_48qeb7k wm-k"/><path class="hft3sp90e wm-k"/><path class="i6zpzmbbs wm-k"/><path class="jokw6bc7e wm-shine"/><path class="bmojt7b5r wm-k"/><path class="j-3kczbyw wm-k"/><path class="wm-k yn5c8zjet"/><path class="jczb7ciuz wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:rat"} {...others} />);
}

export default Component;
