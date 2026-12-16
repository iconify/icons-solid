import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j47t9ib-f.css';
import '../../css/a/a4foiyb0s.css';
import '../../css/i/i47kt6uwa.css';
import '../../css/u/uo5hjdkfe.css';
import '../../css/o/ofxn4abva.css';
import '../../css/e/ekafk9bhr.css';
import '../../css/g/gwj64bl5p.css';
import '../../css/a/ae69mz1vm.css';
import '../../css/n/n3p0cdbgi.css';
import '../../css/k/koi27abzi.css';
import '../../css/w/wjrrk8gug.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="j47t9ib-f wm-shadow"/><path class="a4foiyb0s wm-k"/><path class="i47kt6uwa wm-k"/><path class="uo5hjdkfe wm-k"/><path class="ofxn4abva wm-k"/><path class="ekafk9bhr wm-k"/><path class="gwj64bl5p wm-shine"/><path class="ae69mz1vm wm-k"/><path class="n3p0cdbgi wm-k"/><path class="koi27abzi wm-k"/><path class="wjrrk8gug wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:file-heart"} {...others} />);
}

export default Component;
